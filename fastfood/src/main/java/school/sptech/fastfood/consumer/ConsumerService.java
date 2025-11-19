//package school.sptech.fastfood.consumer;
//
//import org.springframework.amqp.rabbit.annotation.RabbitListener;
//import org.springframework.stereotype.Service;
//import school.sptech.fastfood.model.Pedido;
//
//@Service
//public class ConsumerService {
//
//    @RabbitListener(queues = "${broker.queue.name}")
//    public void receive(Pedido pedido) {
//        System.out.println("📥 Pedido recebido: " + pedido);
//    }
//}
