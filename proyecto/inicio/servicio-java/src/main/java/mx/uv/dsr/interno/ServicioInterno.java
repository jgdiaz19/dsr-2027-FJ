package mx.uv.dsr.interno;

import io.grpc.stub.StreamObserver;
import mx.uv.dsr.interno.v1.InternoGrpc;
import mx.uv.dsr.interno.v1.RevisarRequest;
import mx.uv.dsr.interno.v1.RevisarResponse;

/** Servicio interno según contratos/interno.proto. Agrega aquí las llamadas de tu contrato. */
public final class ServicioInterno extends InternoGrpc.InternoImplBase {
  @Override
  public void revisar(RevisarRequest peticion, StreamObserver<RevisarResponse> respuesta) {
    respuesta.onNext(RevisarResponse.newBuilder().setServicio("interno").build());
    respuesta.onCompleted();
  }
}
