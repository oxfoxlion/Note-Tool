import type { Metadata } from 'next';
import UnlockCardClient from './UnlockCardClient';

export const metadata: Metadata = {
  title: 'Unlock Shared Card | Mipun | Shao',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function SharedCardUnlockPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <UnlockCardClient token={token} />;
}
