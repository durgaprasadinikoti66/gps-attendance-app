'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { useToast } from '@/hooks/use-toast'

interface EmployeeExitFormProps {
  employee: any
  onClose: () => void
}

export function EmployeeExitForm({ employee, onClose }: EmployeeExitFormProps) {
  const [formData, setFormData] = useState({
    exitDate: '',
    exitReason: '',
    exitType: '',
    noticePeriod: '',
    lastWorkingDay: '',
    comments: '',
    clearances: {
      laptop: false,
      idCard: false,
      accessCard: false,
      documents: false,
      dues: false
    }
  })
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      toast({
        title: 'Employee Exit Processed',
        description: `Exit process completed for ${employee?.name}.`,
      })
      setIsLoading(false)
      onClose()
    }, 2000)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleClearanceChange = (field: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      clearances: { ...prev.clearances, [field]: checked }
    }))
  }

  if (!employee) return null

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Employee Information</CardTitle>
          <CardDescription>Details of the employee being processed for exit</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium">Name:</span> {employee.name}
            </div>
            <div>
              <span className="font-medium">Employee ID:</span> {employee.employeeId}
            </div>
            <div>
              <span className="font-medium">Department:</span> {employee.department}
            </div>
            <div>
              <span className="font-medium">Designation:</span> {employee.designation}
            </div>
            <div>
              <span className="font-medium">Join Date:</span> {employee.joinDate}
            </div>
            <div>
              <span className="font-medium">Location:</span> {employee.location}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Exit Details</CardTitle>
          <CardDescription>Provide exit information and reason</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="exitDate">Exit Date *</Label>
              <Input
                id="exitDate"
                type="date"
                value={formData.exitDate}
                onChange={(e) => handleInputChange('exitDate', e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="lastWorkingDay">Last Working Day *</Label>
              <Input
                id="lastWorkingDay"
                type="date"
                value={formData.lastWorkingDay}
                onChange={(e) => handleInputChange('lastWorkingDay', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="exitType">Exit Type *</Label>
              <Select onValueChange={(value) => handleInputChange('exitType', value)} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select exit type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="resignation">Resignation</SelectItem>
                  <SelectItem value="termination">Termination</SelectItem>
                  <SelectItem value="retirement">Retirement</SelectItem>
                  <SelectItem value="contract_end">Contract End</SelectItem>
                  <SelectItem value="layoff">Layoff</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="noticePeriod">Notice Period (Days)</Label>
              <Input
                id="noticePeriod"
                type="number"
                value={formData.noticePeriod}
                onChange={(e) => handleInputChange('noticePeriod', e.target.value)}
                placeholder="30"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="exitReason">Exit Reason *</Label>
            <Select onValueChange={(value) => handleInputChange('exitReason', value)} required>
              <SelectTrigger>
                <SelectValue placeholder="Select reason" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="better_opportunity">Better Opportunity</SelectItem>
                <SelectItem value="personal_reasons">Personal Reasons</SelectItem>
                <SelectItem value="relocation">Relocation</SelectItem>
                <SelectItem value="career_change">Career Change</SelectItem>
                <SelectItem value="work_life_balance">Work-Life Balance</SelectItem>
                <SelectItem value="compensation">Compensation Issues</SelectItem>
                <SelectItem value="performance">Performance Issues</SelectItem>
                <SelectItem value="misconduct">Misconduct</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="comments">Additional Comments</Label>
            <Textarea
              id="comments"
              value={formData.comments}
              onChange={(e) => handleInputChange('comments', e.target.value)}
              placeholder="Any additional notes or comments"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Exit Clearances</CardTitle>
          <CardDescription>Confirm all items have been returned and dues cleared</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="laptop"
                checked={formData.clearances.laptop}
                onCheckedChange={(checked) => handleClearanceChange('laptop', checked as boolean)}
              />
              <Label htmlFor="laptop">Laptop/Computer returned</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="idCard"
                checked={formData.clearances.idCard}
                onCheckedChange={(checked) => handleClearanceChange('idCard', checked as boolean)}
              />
              <Label htmlFor="idCard">ID Card returned</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="accessCard"
                checked={formData.clearances.accessCard}
                onCheckedChange={(checked) => handleClearanceChange('accessCard', checked as boolean)}
              />
              <Label htmlFor="accessCard">Access Card returned</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="documents"
                checked={formData.clearances.documents}
                onCheckedChange={(checked) => handleClearanceChange('documents', checked as boolean)}
              />
              <Label htmlFor="documents">Company documents returned</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="dues"
                checked={formData.clearances.dues}
                onCheckedChange={(checked) => handleClearanceChange('dues', checked as boolean)}
              />
              <Label htmlFor="dues">All dues cleared</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Processing...' : 'Process Exit'}
        </Button>
      </div>
    </form>
  )
}
