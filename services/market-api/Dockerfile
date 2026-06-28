FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace
COPY services/market-api/pom.xml ./pom.xml
COPY services/market-api/src ./src
RUN mvn -q -DskipTests package

FROM eclipse-temurin:21-jre
WORKDIR /app
RUN apt-get update \
    && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/*
COPY --from=build /workspace/target/market-api-0.1.0.jar app.jar
COPY data /app/data
EXPOSE 8080
ENV DATASET_PATH="/app/data/House Price Dataset.csv"
ENTRYPOINT ["java", "-jar", "app.jar"]
