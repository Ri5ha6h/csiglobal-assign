package com.csiglobal.market;

import static org.hamcrest.Matchers.greaterThan;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class MarketControllerTest {
  @Autowired
  private MockMvc mockMvc;

  @Test
  void healthReturnsServiceStatus() throws Exception {
    mockMvc.perform(get("/health"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("ok"))
        .andExpect(jsonPath("$.service").value("market-api"));
  }

  @Test
  void summaryReturnsAggregateMetrics() throws Exception {
    mockMvc.perform(get("/market/summary"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalProperties").value(50))
        .andExpect(jsonPath("$.averagePrice", greaterThan(250000.0)))
        .andExpect(jsonPath("$.minPrice").value(160000.0))
        .andExpect(jsonPath("$.maxPrice").value(410000.0))
        .andExpect(jsonPath("$.bedroomSegments['4 bedrooms']", greaterThan(0)));
  }

  @Test
  void propertiesSupportFilteringAndSorting() throws Exception {
    mockMvc.perform(get("/market/properties")
            .param("minBedrooms", "4")
            .param("minSchoolRating", "8.5")
            .param("sortBy", "price")
            .param("sortDirection", "desc")
            .param("limit", "3"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$", hasSize(3)))
        .andExpect(jsonPath("$[0].bedrooms").value(4))
        .andExpect(jsonPath("$[0].schoolRating", greaterThan(8.4)))
        .andExpect(jsonPath("$[0].price").value(410000.0));
  }
}
