import type { Metadata } from 'next';
import UnlockBoardClient from './UnlockBoardClient';

export const metadata: Metadata = {
  title: 'Unlock Shared Board | Mipun | Shao',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function SharedBoardUnlockPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <UnlockBoardClient token={token} />;
}
