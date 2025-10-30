import { AppLayout } from '@/containers/layout/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText, Download, Calendar } from 'lucide-react'

export default function ReportsPage() {
  const reportTypes = [
    { name: 'Fleet Utilization Report', description: 'Vehicle usage and efficiency metrics' },
    { name: 'Driver Performance Report', description: 'Driver statistics and ratings' },
    { name: 'Revenue Report', description: 'Financial summary and analysis' },
    { name: 'Maintenance Report', description: 'Service history and upcoming maintenance' },
    { name: 'Fuel Consumption Report', description: 'Fuel usage and costs' },
    { name: 'Compliance Report', description: 'Regulatory and insurance compliance' },
  ]

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Reports</h1>
          <p className="text-muted-foreground">Generate and download fleet reports</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reportTypes.map((report, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <CardTitle className="text-base">{report.name}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{report.description}</p>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                  <Button size="sm" variant="outline">
                    <Calendar className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  )
}

