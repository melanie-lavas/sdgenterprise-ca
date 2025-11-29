import { QRCodeSVG } from 'qrcode.react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface QRCodeProps {
  url?: string;
  size?: number;
  showDownload?: boolean;
}

export const QRCode = ({ 
  url = "https://sdgenterprise.ca", 
  size = 200,
  showDownload = true 
}: QRCodeProps) => {
  
  const downloadQR = () => {
    const svg = document.getElementById('qr-code-svg');
    if (!svg) return;
    
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      canvas.width = size * 2;
      canvas.height = size * 2;
      ctx?.drawImage(img, 0, 0, size * 2, size * 2);
      
      const link = document.createElement('a');
      link.download = 'sdg-entreprise-qrcode.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <Card className="w-fit mx-auto">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-lg">Scannez pour visiter notre site</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <div className="bg-white p-4 rounded-lg">
          <QRCodeSVG 
            id="qr-code-svg"
            value={url} 
            size={size}
            level="H"
            includeMargin={true}
          />
        </div>
        <p className="text-sm text-muted-foreground text-center">{url}</p>
        {showDownload && (
          <Button onClick={downloadQR} variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Télécharger le QR Code
          </Button>
        )}
      </CardContent>
    </Card>
  );
};
