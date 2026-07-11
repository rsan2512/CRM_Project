import { Injectable } from '@angular/core';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { CustomerLead } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ExportService {

  exportToExcel(leads: CustomerLead[], fileName = 'customer_leads'): void {
    const rows = leads.map(l => ({
      'Customer Name': l.customerName,
      'Mobile': l.mobile,
      'Email': l.email,
      'Lead Type': l.leadTypeName,
      'City': l.city,
      'Status': l.status,
      'Priority': l.priority,
      'Assigned Executive': l.assignedExecutive,
      'Next Follow-up': l.nextFollowupDate,
      'Created Date': l.createdDate
    }));
    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Leads');
    XLSX.writeFile(workbook, `${fileName}.xlsx`);
  }

  exportToPdf(leads: CustomerLead[], fileName = 'customer_leads'): void {
    const doc = new jsPDF();
    doc.text('Customer Leads', 14, 15);
    autoTable(doc, {
      startY: 20,
      head: [['Name', 'Mobile', 'Lead Type', 'City', 'Status', 'Priority', 'Executive']],
      body: leads.map(l => [
        l.customerName, l.mobile, l.leadTypeName || '', l.city || '',
        l.status, l.priority, l.assignedExecutive || ''
      ]),
      styles: { fontSize: 8 }
    });
    doc.save(`${fileName}.pdf`);
  }
}
