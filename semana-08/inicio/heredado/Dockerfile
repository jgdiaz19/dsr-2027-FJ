FROM eclipse-temurin:25-jdk
WORKDIR /app
COPY Adeudos.java .
COPY adeudos.wsdl recursos/
RUN javac -d clases Adeudos.java
USER 1000
CMD ["java", "-cp", "clases:recursos", "Adeudos"]
