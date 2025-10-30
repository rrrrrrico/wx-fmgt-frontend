import { DriverPortalLayout } from '@/containers/layout/DriverPortalLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText, Upload, Download } from 'lucide-react'

export default function DriverDocumentsPage() {
  const documents = [
    { name: 'Driver\'s License', status: 'Valid', expiry: '2026-12-31' },
    { name: 'Insurance Certificate', status: 'Valid', expiry: '2025-06-30' },
    { name: 'Medical Certificate', status: 'Valid', expiry: '2025-12-31' },
  ]

  return (
    <DriverPortalLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Documents</h1>
            <p className="text-muted-foreground">Manage your driving documents and certificates</p>
          </div>
          <Button>
            <Upload className="mr-2 h-4 w-4" />
            Upload Document
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {documents.map((doc, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  <CardTitle className="text-base">{doc.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Status:</span>
                  <span className="font-medium text-green-600">{doc.status}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Expiry:</span>
                  <span className="font-medium">{doc.expiry}</span>
                </div>
                <Button size="sm" variant="outline" className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DriverPortalLayout>
  )
}

