package com.Sanjan.billingSoftware.service;

import com.Sanjan.billingSoftware.io.RazorpayOrderResponse;
import com.razorpay.RazorpayException;
public interface RazorpayService {
    RazorpayOrderResponse createOrder(Double amount,String currency) throws RazorpayException;
}
