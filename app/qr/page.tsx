'use client';

import { QRCodeCanvas } from 'qrcode.react';
import { useSearchParams } from 'next/navigation';

export default function QRPage() {
  const searchParams = useSearchParams();
  const url = searchParams.get('url') || 'www.antonioarcher.com';

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-16">
      <p className="kicker mb-6">Share</p>
      <div className="bg-white p-8 shadow-lg">
        <QRCodeCanvas 
          value={url}
          size={400}
          level="H"
          includeMargin={true}
        />
      </div>
      <p className="text-muted-foreground mt-6 text-center">
        Scan to visit: {url}
      </p>
    </div>
  );
}