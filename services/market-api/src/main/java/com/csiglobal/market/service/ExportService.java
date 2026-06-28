package com.csiglobal.market.service;

import com.csiglobal.market.model.HousingRecord;
import com.lowagie.text.Document;
import com.lowagie.text.DocumentException;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class ExportService {
  private static final String[] HEADERS = {
      "id", "square_footage", "bedrooms", "bathrooms", "year_built", "lot_size",
      "distance_to_city_center", "school_rating", "price"
  };

  public byte[] toCsv(List<HousingRecord> rows) {
    StringBuilder csv = new StringBuilder(String.join(",", HEADERS)).append('\n');
    for (HousingRecord row : rows) {
      csv.append(row.id()).append(',')
          .append(row.squareFootage()).append(',')
          .append(row.bedrooms()).append(',')
          .append(row.bathrooms()).append(',')
          .append(row.yearBuilt()).append(',')
          .append(row.lotSize()).append(',')
          .append(row.distanceToCityCenter()).append(',')
          .append(row.schoolRating()).append(',')
          .append(row.price()).append('\n');
    }
    return csv.toString().getBytes(StandardCharsets.UTF_8);
  }

  public byte[] toPdf(List<HousingRecord> rows) {
    try {
      ByteArrayOutputStream output = new ByteArrayOutputStream();
      Document document = new Document();
      PdfWriter.getInstance(document, output);
      document.open();
      document.add(new Paragraph("Property Market Export", FontFactory.getFont(FontFactory.HELVETICA_BOLD, 16)));
      document.add(new Paragraph(rows.size() + " matching properties", FontFactory.getFont(FontFactory.HELVETICA, 10)));

      PdfPTable table = new PdfPTable(5);
      table.setWidthPercentage(100);
      addHeader(table, "ID");
      addHeader(table, "Price");
      addHeader(table, "Sqft");
      addHeader(table, "Beds/Baths");
      addHeader(table, "School");
      for (HousingRecord row : rows) {
        table.addCell(String.valueOf(row.id()));
        table.addCell(String.format("$%,.0f", row.price()));
        table.addCell(String.valueOf(row.squareFootage()));
        table.addCell(row.bedrooms() + " / " + row.bathrooms());
        table.addCell(String.valueOf(row.schoolRating()));
      }
      document.add(table);
      document.close();
      return output.toByteArray();
    } catch (DocumentException exception) {
      throw new IllegalStateException("Unable to generate PDF export.", exception);
    }
  }

  private void addHeader(PdfPTable table, String label) {
    PdfPCell cell = new PdfPCell(new Phrase(label, FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9, Font.BOLD)));
    table.addCell(cell);
  }
}
