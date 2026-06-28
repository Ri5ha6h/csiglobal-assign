package com.csiglobal.market.service;

import com.csiglobal.market.model.HousingRecord;
import jakarta.annotation.PostConstruct;
import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class HousingDatasetService {
  private List<HousingRecord> records = List.of();

  @PostConstruct
  void loadDataset() throws IOException {
    Path path = resolveDatasetPath();
    List<HousingRecord> loaded = new ArrayList<>();
    try (BufferedReader reader = Files.newBufferedReader(path)) {
      String header = reader.readLine();
      if (header == null || !header.contains("square_footage")) {
        throw new IllegalStateException("Housing dataset is missing the expected header");
      }
      String line;
      while ((line = reader.readLine()) != null) {
        if (line.isBlank()) {
          continue;
        }
        String[] cells = line.split(",");
        loaded.add(new HousingRecord(
            Integer.parseInt(cells[0]),
            Integer.parseInt(cells[1]),
            Integer.parseInt(cells[2]),
            Double.parseDouble(cells[3]),
            Integer.parseInt(cells[4]),
            Integer.parseInt(cells[5]),
            Double.parseDouble(cells[6]),
            Double.parseDouble(cells[7]),
            Double.parseDouble(cells[8])));
      }
    }
    records = List.copyOf(loaded);
  }

  public List<HousingRecord> allRecords() {
    return records;
  }

  private Path resolveDatasetPath() {
    String configured = System.getenv("DATASET_PATH");
    List<Path> candidates = new ArrayList<>();
    if (configured != null && !configured.isBlank()) {
      candidates.add(Path.of(configured));
    }
    candidates.add(Path.of("../../data/House Price Dataset.csv"));
    candidates.add(Path.of("data/House Price Dataset.csv"));
    candidates.add(Path.of("/app/data/House Price Dataset.csv"));
    return candidates.stream()
        .filter(Files::exists)
        .findFirst()
        .orElseThrow(() -> new IllegalStateException("Unable to locate House Price Dataset.csv"));
  }
}
