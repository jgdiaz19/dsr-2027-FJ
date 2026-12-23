package mx.uv.dsr.grpc;

import io.grpc.Status;
import io.grpc.stub.StreamObserver;
import java.util.OptionalInt;
import mx.uv.dsr.grpc.v1.ConsultarRequest;
import mx.uv.dsr.grpc.v1.Disponibilidad;
import mx.uv.dsr.grpc.v1.PrestamosGrpc;

/**
 * Servicio de préstamos de la sede Norte. gRPC atiende cada llamada en su propio hilo.
 *
 * <p>«consultar» viene resuelta como ejemplo. Agrega «prestar» y «listarInventario»: mientras no
 * las escribas, gRPC responde UNIMPLEMENTED.
 */
public final class ServicioPrestamos extends PrestamosGrpc.PrestamosImplBase {
  private final Inventario inventario;

  public ServicioPrestamos(Inventario inventario) {
    this.inventario = inventario;
  }

  @Override
  public void consultar(ConsultarRequest peticion, StreamObserver<Disponibilidad> respuesta) {
    if (peticion.getIsbn().isBlank()) {
      respuesta.onError(
          Status.INVALID_ARGUMENT.withDescription("Falta el isbn").asRuntimeException());
      return;
    }
    OptionalInt disponibles = inventario.consultar(peticion.getIsbn());
    if (disponibles.isEmpty()) {
      respuesta.onError(
          Status.NOT_FOUND.withDescription("Libro no registrado").asRuntimeException());
      return;
    }
    respuesta.onNext(
        Disponibilidad.newBuilder()
            .setIsbn(peticion.getIsbn())
            .setDisponibles(disponibles.getAsInt())
            .build());
    respuesta.onCompleted();
  }
}
