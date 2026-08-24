package com.Sanjan.billingSoftware.controller;


import com.Sanjan.billingSoftware.io.OrderResponse;
import com.Sanjan.billingSoftware.io.PaymentRequest;
import com.Sanjan.billingSoftware.io.PaymentVerificationRequest;
import com.Sanjan.billingSoftware.io.RazorpayOrderResponse;
import com.Sanjan.billingSoftware.service.OrderService;
import com.Sanjan.billingSoftware.service.RazorpayService;
import com.razorpay.RazorpayException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/payments")
public class PaymentController {
    @Autowired
    private RazorpayService razorpayService;
    @Autowired
    private OrderService orderService;

    @PostMapping("/create-order")
    @ResponseStatus(HttpStatus.CREATED)
    public RazorpayOrderResponse createRazorpayOrder(@RequestBody PaymentRequest request) throws RazorpayException {
        return razorpayService.createOrder(request.getAmount(),request.getCurrency());
    }

    @PostMapping("/verify")
    public OrderResponse verifyPayment(@RequestBody PaymentVerificationRequest request){
        return orderService.verifyPayment(request);
    }
}
