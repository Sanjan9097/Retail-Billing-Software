//package com.Sanjan.billingSoftware.service.impl;
//
//import com.Sanjan.billingSoftware.entity.OrderEntity;
//import com.Sanjan.billingSoftware.entity.OrderItemEntity;
//import com.Sanjan.billingSoftware.io.*;
//import com.Sanjan.billingSoftware.repository.OrderEntityRepository;
//import com.Sanjan.billingSoftware.service.OrderService;
//import lombok.AllArgsConstructor;
//import lombok.NoArgsConstructor;
//import org.slf4j.Logger;
//import org.slf4j.LoggerFactory;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.data.domain.PageRequest;
//import org.springframework.stereotype.Service;
//
//import java.time.LocalDate;
//import java.util.List;
//
//
//@Service
//@AllArgsConstructor
//@NoArgsConstructor
//public class OrderServiceImp implements OrderService {
//    private static final Logger log= LoggerFactory.getLogger(OrderServiceImp.class);
//    @Autowired
//    private OrderEntityRepository orderEntityRepository;
//
//    @Override
//    public OrderResponse createOrder(OrderRequest request){
//        OrderEntity newOrder= convertToOrderEntity(request);
//        PaymentDetails paymentDetails= new PaymentDetails();
//        paymentDetails.setStatus(newOrder.getPaymentMethod()== PaymentMethod.CASH ? PaymentDetails.PaymentStatus.COMPLETE:
//                PaymentDetails.PaymentStatus.PENDING);
//        newOrder.setItems(orderItems);
//        newOrder=orderEntityRepository.save(newOrder);
//
//        return convertToResponse(newOrder);
//    }
//  private OrderItemEntity convertToOrderEntity(OrderRequest.OrderItemRequest orderItemRequest){
//        return OrderItemEntity.builder()
//                .itemId(orderItemRequest.getItemId())
//                .name(orderItemRequest.getName())
//                .price(orderItemRequest.getPrice())
//                .quantity(orderItemRequest.getQuantity())
//                .build();
//  }
//private OrderResponse convertToResponse(OrderEntity newOrder){
//        return OrderResponse.builder()
//                .orderId(newOrder.getOrderId())
//                .customerName(newOrder.getCustomerName())
//                .phoneNumber(newOrder.getPhoneNumber())
//                .subtotal(newOrder.getSubtotal())
//                .tax(newOrder.getTax())
//                .grandTotal(newOrder.getGrandTotal())
//                .paymentMethod(newOrder.getPaymentMethod())
//                .items(newOrder.getItems().stream()
//                        .map(this::convertToItemResponse).toList())
//                .paymentDetails(newOrder.getPaymentDetails())
//                .createdAt(newOrder.getCreateAt())
//                .build();
//}
//private OrderResponse.OrderItemResponse convertToItemResponse(OrderRequest request){
//    return OrderEntity.builder()
//            .customerName(request.getCustomerName())
//            .phoneNumber(request.getPhoneNumber())
//            .subtotal(request.getSubtotal())
//            .tax(request.getTax())
//            .grandTotal(request.getGrandTotal())
//            .paymentMethod(PaymentMethod.valueOf(request.getPaymentMethod()))
//            .build();
//}
//
//@Override
//    public void deleteOrder(String orderId){
//        OrderEntity existingOrder= orderEntityRepository.findByOrderId(orderId).orElseThrow(()-> new RuntimeException("Order not found"));
//        orderEntityRepository.delete(existingOrder);
//}
//@Override
//    public List<OrderResponse> getLatestOrders(){
//        return orderEntityRepository.findAllByOrderByCreatedAtDesc().stream().map(this::convertToResponse).toList();
//}
//@Override
//    public OrderResponse verifyPayment(PaymentVerificationRequest request){
//    System.out.println(request);
//
//    OrderEntity existingOrder= orderEntityRepository.findByOrderId(request.getOrderId())
//            .orElseThrow(()-> new RuntimeException("Order not found"));
//    if(!verifyRazorpaySignature(request.getRazorpayOrderId(),request.getRazorpayPaymentId(),request.getRazorpaySignature())){
//        throw new RuntimeException("Payment verification failed");
//    }
//
//    PaymentDetails paymentDetails=existingOrder.getPaymentDetails();
//    paymentDetails.setRazorpayOrderId(request.getRazorpayOrderId());
//    paymentDetails.setRazorpayPaymentId(request.getRazorpayPaymentId());
//    paymentDetails.setRazorpaySignature(request.getRazorpaySignature());
//    paymentDetails.setStatus(PaymentDetails.PaymentStatus.COMPLETE);
//    existingOrder= orderEntityRepository.save(existingOrder);
//    return convertToResponse(existingOrder);
//}
// @Override
//    public Double sumSalesByDate(LocalDate date){
//        return orderEntityRepository.sumSalesByDate(date);
// }
// @Override
//    public Long countByOrderDate(LocalDate date){
//        return orderEntityRepository.countByOrderDate(date);
// }
// @Override
//    public List<OrderResponse> findRecentOrders(){
//        return orderEntityRepository.findRecentOrder(PageRequest.of(0,5)).stream().map(this::convertToResponse).toList();
// }
// private boolean verifyRazorpaySignature(String razorpayOrderId,String razorpayPaymentId,String razorpaySignature){
//        return  true;
// }
//}
package com.Sanjan.billingSoftware.service.impl;

import com.Sanjan.billingSoftware.entity.OrderEntity;
import com.Sanjan.billingSoftware.entity.OrderItemEntity;
import com.Sanjan.billingSoftware.io.*;
import com.Sanjan.billingSoftware.repository.OrderEntityRepository;
import com.Sanjan.billingSoftware.service.OrderService;
import lombok.AllArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@AllArgsConstructor
public class OrderServiceImp implements OrderService {

    private static final Logger log =
            LoggerFactory.getLogger(OrderServiceImp.class);

    private final OrderEntityRepository orderEntityRepository;

    @Override
    public OrderResponse createOrder(OrderRequest request) {

        // Convert request to OrderEntity
        OrderEntity newOrder = convertToOrderEntity(request);

        // Convert request items to OrderItemEntity
        List<OrderItemEntity> orderItems = request.getItems()
                .stream()
                .map(this::convertToOrderItemEntity)
                .toList();

        // Set items
        newOrder.setItems(orderItems);

        // Payment details
        PaymentDetails paymentDetails = new PaymentDetails();

        paymentDetails.setStatus(
                newOrder.getPaymentMethod() == PaymentMethod.CASH
                        ? PaymentDetails.PaymentStatus.COMPLETE
                        : PaymentDetails.PaymentStatus.PENDING
        );

        newOrder.setPaymentDetails(paymentDetails);

        // Save order
        newOrder = orderEntityRepository.save(newOrder);

        return convertToResponse(newOrder);
    }

    // Convert OrderRequest -> OrderEntity
    private OrderEntity convertToOrderEntity(OrderRequest request) {

        return OrderEntity.builder()
                .orderId(request.getOrderId())
                .customerName(request.getCustomerName())
                .phoneNumber(request.getPhoneNumber())
                .subtotal(request.getSubtotal())
                .tax(request.getTax())
                .grandTotal(request.getGrandTotal())
                .paymentMethod(
                        PaymentMethod.valueOf(request.getPaymentMethod())
                )
                .build();
    }

    // Convert OrderItemRequest -> OrderItemEntity
    private OrderItemEntity convertToOrderItemEntity(
            OrderRequest.OrderItemRequest orderItemRequest) {

        return OrderItemEntity.builder()
                .itemId(orderItemRequest.getItemId())
                .name(orderItemRequest.getName())
                .price(orderItemRequest.getPrice())
                .quantity(orderItemRequest.getQuantity())
                .build();
    }

    // Convert OrderEntity -> OrderResponse
    private OrderResponse convertToResponse(OrderEntity newOrder) {

        return OrderResponse.builder()
                .orderId(newOrder.getOrderId())
                .customerName(newOrder.getCustomerName())
                .phoneNumber(newOrder.getPhoneNumber())
                .subtotal(newOrder.getSubtotal())
                .tax(newOrder.getTax())
                .grandTotal(newOrder.getGrandTotal())
                .paymentMethod(newOrder.getPaymentMethod())
                .items(
                        newOrder.getItems()
                                .stream()
                                .map(this::convertToItemResponse)
                                .toList()
                )
                .paymentDetails(newOrder.getPaymentDetails())
                .createdAt(newOrder.getCreatedAt())
                .build();
    }

    // Convert OrderItemEntity -> OrderItemResponse
    private OrderResponse.OrderItemResponse convertToItemResponse(
            OrderItemEntity item) {

        return OrderResponse.OrderItemResponse.builder()
                .itemId(item.getItemId())
                .name(item.getName())
                .price(item.getPrice())
                .quantity(item.getQuantity())
                .build();
    }

    @Override
    public void deleteOrder(String orderId) {

        OrderEntity existingOrder =
                orderEntityRepository.findByOrderId(orderId)
                        .orElseThrow(
                                () -> new RuntimeException("Order not found")
                        );

        orderEntityRepository.delete(existingOrder);
    }

    @Override
    public List<OrderResponse> getLatestOrders() {

        return orderEntityRepository
                .findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    @Override
    public OrderResponse verifyPayment(
            PaymentVerificationRequest request) {

        log.info("Payment verification request: {}", request);

        OrderEntity existingOrder =
                orderEntityRepository.findByOrderId(request.getOrderId())
                        .orElseThrow(
                                () -> new RuntimeException("Order not found")
                        );

        if (!verifyRazorpaySignature(
                request.getRazorpayOrderId(),
                request.getRazorpayPaymentId(),
                request.getRazorpaySignature())) {

            throw new RuntimeException("Payment verification failed");
        }

        PaymentDetails paymentDetails =
                existingOrder.getPaymentDetails();

        paymentDetails.setRazorpayOrderId(
                request.getRazorpayOrderId()
        );

        paymentDetails.setRazorpayPaymentId(
                request.getRazorpayPaymentId()
        );

        paymentDetails.setRazorpaySignature(
                request.getRazorpaySignature()
        );

        paymentDetails.setStatus(
                PaymentDetails.PaymentStatus.COMPLETE
        );

        existingOrder =
                orderEntityRepository.save(existingOrder);

        return convertToResponse(existingOrder);
    }

    @Override
    public Double sumSalesByDate(LocalDate date) {

        return orderEntityRepository.sumSalesByDate(date);
    }

    @Override
    public Long countByOrderDate(LocalDate date) {

        return orderEntityRepository.countByOrderDate(date);
    }

    @Override
    public List<OrderResponse> findRecentOrders() {

        return orderEntityRepository
                .findRecentOrder(PageRequest.of(0, 5))
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    private boolean verifyRazorpaySignature(
            String razorpayOrderId,
            String razorpayPaymentId,
            String razorpaySignature) {

        // TODO: Implement actual Razorpay signature verification
        return true;
    }
}