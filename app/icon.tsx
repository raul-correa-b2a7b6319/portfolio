import { ImageResponse } from 'next/og';
import { readFile } from 'fs/promises';
import { join } from 'path';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default async function Icon() {
  const fontData = await readFile(
    join(process.cwd(), 'assets/fonts/Fraunces-Bold.woff')
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#1c1917',
          color: '#faf9f7',
          fontFamily: 'Fraunces',
          fontSize: 22
        }}
      >
        R
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Fraunces', data: fontData, style: 'normal', weight: 700 }
      ]
    }
  );
}
