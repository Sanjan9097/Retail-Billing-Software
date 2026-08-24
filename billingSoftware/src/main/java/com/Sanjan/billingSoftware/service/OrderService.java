package com.Sanjan.billingSoftware.service;

import com.Sanjan.billingSoftware.io.OrderRequest;
import com.Sanjan.billingSoftware.io.OrderResponse;
import com.Sanjan.billingSoftware.io.PaymentVerificationRequest;

import java.time.LocalDate;
import java.util.List;

public interface OrderService {
    OrderResponse createOrder(OrderRequest request);
    void deleteOrder(String orderId);
    List<OrderResponse> getLatestOrders();
    OrderResponse verifyPayment(PaymentVerificationRequest request);
    Double sumSalesByDate(LocalDate data);
    Long countByOrderDate(LocalDate date);
    List<OrderResponse> findRecentOrders();
}
