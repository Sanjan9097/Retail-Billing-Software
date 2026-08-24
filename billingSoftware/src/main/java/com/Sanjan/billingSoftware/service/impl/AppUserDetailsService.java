

package com.Sanjan.billingSoftware.service.impl;

import com.Sanjan.billingSoftware.entity.UserEntity;
import com.Sanjan.billingSoftware.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
public class AppUserDetailsService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        UserEntity userEntity = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "Email not found: " + email
                        )
                );

        String role = userEntity.getRole();

        if (!role.startsWith("ROLE_")) {
            role = "ROLE_" + role;
        }

        return new User(
                userEntity.getEmail(),
                userEntity.getPassword(),
                Collections.singleton(
                        new SimpleGrantedAuthority(role)
                )
        );
    }
}
