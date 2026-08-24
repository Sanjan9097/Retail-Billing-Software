package com.Sanjan.billingSoftware.service;

import com.Sanjan.billingSoftware.io.UserRequest;
import com.Sanjan.billingSoftware.io.UserResponse;

import java.util.List;

public interface UserService {
    UserResponse createUser(UserRequest userRequest);
    String getUserRole(String email);
    List<UserResponse> readUsers();
    void deleteUser(String id);
}
