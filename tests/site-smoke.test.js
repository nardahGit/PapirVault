import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const siteRoot = path.join(repositoryRoot, 'App', 'Body');
const htmlPages = readdirSync(siteRoot)
  .filter((name) => name.toLowerCase().endsWith('.html'))
  .sort();

const readSiteFile = (filePath) => readFileSync(path.join(siteRoot, filePath), 'utf8');

describe('PapirVault static site', () => {
  it('gives every page a language, title, main landmark, and one primary heading', () => {
    expect(htmlPages.length).toBeGreaterThan(0);

    for (const page of htmlPages) {
      const html = readSiteFile(page);

      expect(html, `${page} should declare its document language`).toMatch(/<html\b[^>]*\blang=["'][^"']+["']/i);
      expect(html, `${page} should have a non-empty title`).toMatch(/<title>\s*[^<]+\s*<\/title>/i);
      expect((html.match(/<main\b/gi) || []).length, `${page} should have one main landmark`).toBe(1);
      expect((html.match(/<h1\b/gi) || []).length, `${page} should have one primary heading`).toBe(1);
    }
  });

  it('references only existing local pages and assets', () => {
    const localReferencePattern = /<(?:a|link|script)\b[^>]*>/gi;

    for (const page of htmlPages) {
      const html = readSiteFile(page);
      const tags = html.match(localReferencePattern) || [];

      for (const tag of tags) {
        const attribute = tag.match(/\b(?:href|src)\s*=\s*(["'])(.*?)\1/i);
        if (!attribute) continue;

        const reference = attribute[2].trim();
        if (!reference || reference.includes('${') || /^(?:#|[a-z][a-z\d+.-]*:|\/\/)/i.test(reference)) continue;

        const url = new URL(reference, `https://papirvault.test/${page}`);
        const target = path.resolve(siteRoot, `.${decodeURIComponent(url.pathname)}`);
        const relativeTarget = path.relative(siteRoot, target);

        expect(
          relativeTarget.startsWith('..') || path.isAbsolute(relativeTarget),
          `${page} references a path outside the hosted site: ${reference}`
        ).toBe(false);
        expect(existsSync(target), `${page} references missing local file: ${reference}`).toBe(true);
      }
    }
  });

  it('keeps the client request, issuer review, and upload controls available', () => {
    const requestPage = readSiteFile('ClientVerification.html');
    const issuerDashboard = readSiteFile('IssuerDashboard.html');
    const issuerDocuments = readSiteFile('IssuerDocuments.html');

    for (const id of ['newRequestForm', 'organizationTypeInput', 'bookingDateInput', 'documentNameInput']) {
      expect(requestPage, `client request form should include ${id}`).toContain(`id="${id}"`);
    }

    expect(issuerDashboard).toContain('modalAcceptBtn');
    expect(issuerDashboard).toContain('modalRejectBtn');

    for (const id of ['issuerFileInput', 'issuerDocType', 'issuerClientUid', 'issuerUploadForm', 'legalConsent']) {
      expect(issuerDocuments, `issuer upload form should include ${id}`).toContain(`id="${id}"`);
    }
  });

  it('keeps public code verification and optional accessible voice output wired', () => {
    const verificationPage = readSiteFile('VerifyStatus.html');
    const sharedScript = readFileSync(path.join(siteRoot, 'Main', 'animations.js'), 'utf8');

    expect(verificationPage).toContain('verifyCodeForm');
    expect(verificationPage).toContain('verifyCodeInput');
    expect(sharedScript).toContain('SpeechSynthesisUtterance');
    expect(sharedScript).toContain("button.setAttribute('aria-label', 'Read page aloud')");
    expect(sharedScript).toContain("status.setAttribute('aria-live', 'polite')");
    expect(sharedScript).toContain("button.innerHTML = '<i class=\"bi bi-stop-circle-fill\"");
  });
});
