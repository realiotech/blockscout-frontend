// @vitest-environment jsdom
// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import type { AddressMetadataTagFormatted } from 'src/features/address-metadata/types/client';

import * as metadataMock from 'src/features/address-metadata/mocks/tags';

import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from 'vitest/lib';

import AddressAlerts from './AddressAlerts';

const MALICIOUS_NOTE_HTML = [
  '<script>window.__xss = true</script>',
  '<img src="x" onerror="window.__xss = true">',
  '<a href="javascript:window.__xss = true">click</a>',
  '<b onmouseover="window.__xss = true">Bold</b>',
].join('');

const maliciousNoteTag: AddressMetadataTagFormatted = {
  ...metadataMock.noteTag,
  meta: {
    ...metadataMock.noteTag.meta,
    data: MALICIOUS_NOTE_HTML,
  },
};

describe('AddressAlerts', () => {
  afterEach(cleanup);

  it('strips scripts, event handlers and javascript: links from note html', () => {
    render(<AddressAlerts tags={ [ maliciousNoteTag ] }/>);

    const note = screen.getByText('Bold').parentElement;

    expect(note?.querySelector('script')).toBeNull();
    expect(note?.querySelector('[onerror]')).toBeNull();
    expect(note?.querySelector('[onmouseover]')).toBeNull();
    expect(note?.querySelector('a[href^="javascript:"]')).toBeNull();
  });

  it('keeps bold text and links in note html', () => {
    render(<AddressAlerts tags={ [ metadataMock.noteTag ] }/>);

    expect(screen.getByText('Warning!').tagName).toBe('B');

    const link = screen.getByRole('link', { name: 'report' });
    expect(link.getAttribute('href')).toBe('https://example.com');
    expect(link.getAttribute('target')).toBe('_blank');
  });
});
