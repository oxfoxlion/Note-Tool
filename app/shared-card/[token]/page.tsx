import type { Metadata } from 'next';
import { API_BASE } from '../../../lib/api';
import SharedCardClient from './SharedCardClient';

type SharedCardPayload = {
  isPasswordProtected?: boolean;
  title?: string | null;
  description?: string | null;
};

async function fetchSharedCardMeta(token: string): Promise<SharedCardPayload | null> {
  try {
    const response = await fetch(`${API_BASE}/note_tool/card/share/${encodeURIComponent(token)}/meta`, {
      cache: 'no-store',
    });
    if (!response.ok) {
      return null;
    }
    const data = (await response.json()) as SharedCardPayload;
    return data;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ token: string }> }): Promise<Metadata> {
  const { token } = await params;
  const data = await fetchSharedCardMeta(token);
  const title = data?.title?.trim() || 'Shared Card';
  const description = data?.description?.trim() || 'Connect the Mind, Punch the Memory.';
  const isPasswordProtected = Boolean(data?.isPasswordProtected);

  return {
    title: `${title} | Mipun | Shao`,
    description,
    robots: isPasswordProtected
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
        },
  };
}

export default async function SharedCardPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <SharedCardClient token={token} />;
}
