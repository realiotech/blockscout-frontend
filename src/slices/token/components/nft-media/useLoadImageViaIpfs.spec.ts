// @vitest-environment jsdom

import { describe, it, expect, vi } from 'vitest';
import { renderHook } from 'vitest/lib';

const IPFS_IMAGE_URL = 'ipfs://example/image.png';

vi.mock('@helia/verified-fetch', () => {
  throw new Error('Cannot find module \'interface-datastore\'');
});

describe('useLoadImageViaIpfs', () => {
  it('does not evaluate @helia/verified-fetch until an image is loaded through IPFS', async() => {
    const { 'default': useLoadImageViaIpfs } = await import('./useLoadImageViaIpfs');
    const { result } = renderHook(() => useLoadImageViaIpfs());

    await expect(result.current(IPFS_IMAGE_URL)).rejects.toThrow();
  });
});
