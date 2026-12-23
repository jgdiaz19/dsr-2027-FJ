# Se construye desde la raíz del repositorio, porque necesita la carpeta contratos/ (ver compose.yaml).
FROM maven:3.9-eclipse-temurin-25 AS construccion
WORKDIR /app/servicio-java
COPY contratos ../contratos
COPY servicio-java/pom.xml .
COPY servicio-java/src/main src/main
RUN mvn -B -q -DskipTests package

FROM eclipse-temurin:25-jre
WORKDIR /app
COPY --from=construccion /app/servicio-java/target/servicio.jar .
COPY --from=construccion /app/servicio-java/target/lib lib
USER 1000
EXPOSE 50051
CMD ["java", "-jar", "servicio.jar"]
