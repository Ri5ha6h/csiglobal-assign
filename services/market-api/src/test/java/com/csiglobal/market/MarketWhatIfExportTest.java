package com.csiglobal.market;

import static org.hamcrest.Matchers.containsString;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.csiglobal.market.client.ModelApiClient;
import com.csiglobal.market.model.MarketFilters;
import com.csiglobal.market.service.MarketAnalysisService;
import java.nio.charset.StandardCharsets;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.cache.Cache;
import org.springframework.cache.CacheManager;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest
@AutoConfigureMockMvc
class MarketWhatIfExportTest {
  @Autowired
  private MockMvc mockMvc;

  @Autowired
  private MarketAnalysisService analysisService;

  @Autowired
  private CacheManager cacheManager;

  @MockBean
  private ModelApiClient modelApiClient;

  @Test
  void whatIfDelegatesToModelApi() throws Exception {
    when(modelApiClient.predict(any())).thenReturn(312500.0);

    mockMvc.perform(post("/market/what-if")
            .contentType(MediaType.APPLICATION_JSON)
            .content("""
                {
                  "square_footage": 1550,
                  "bedrooms": 3,
                  "bathrooms": 2,
                  "year_built": 1997,
                  "lot_size": 6800,
                  "distance_to_city_center": 4.1,
                  "school_rating": 7.6
                }
                """))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.predictedPrice").value(312500.0))
        .andExpect(jsonPath("$.features.square_footage").value(1550.0));

    verify(modelApiClient).predict(any());
  }

  @Test
  void csvExportUsesFilteredRowsAndDownloadHeaders() throws Exception {
    mockMvc.perform(get("/market/export.csv")
            .param("minBedrooms", "4")
            .param("minSchoolRating", "8.5")
            .param("limit", "5"))
        .andExpect(status().isOk())
        .andExpect(header().string("Content-Disposition", containsString("market-export.csv")))
        .andExpect(content().contentTypeCompatibleWith("text/csv"))
        .andExpect(content().string(containsString("id,square_footage,bedrooms,bathrooms,year_built,lot_size,distance_to_city_center,school_rating,price")))
        .andExpect(content().string(containsString(",4,")));
  }

  @Test
  void pdfExportReturnsPdfBytesAndDownloadHeaders() throws Exception {
    MvcResult result = mockMvc.perform(get("/market/export.pdf")
            .param("maxPrice", "250000")
            .param("limit", "5"))
        .andExpect(status().isOk())
        .andExpect(header().string("Content-Disposition", containsString("market-export.pdf")))
        .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PDF))
        .andReturn();

    byte[] body = result.getResponse().getContentAsByteArray();
    org.assertj.core.api.Assertions.assertThat(body.length).isGreaterThan(100);
    String prefix = new String(body, 0, 4, StandardCharsets.US_ASCII);
    org.assertj.core.api.Assertions.assertThat(prefix).isEqualTo("%PDF");
  }

  @Test
  void marketPropertyQueriesAreCacheableByFilterContract() {
    MarketFilters filters = new MarketFilters(4, null, null, null, 8.5, null, null, null, null, null, "price", "desc", 5);
    Cache cache = cacheManager.getCache("marketProperties");
    org.assertj.core.api.Assertions.assertThat(cache).isNotNull();

    cache.clear();
    analysisService.properties(filters);
    analysisService.properties(filters);

    org.assertj.core.api.Assertions.assertThat(cache.get(filters)).isNotNull();
  }
}
