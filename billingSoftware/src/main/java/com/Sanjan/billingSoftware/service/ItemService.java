package com.Sanjan.billingSoftware.service;

import com.Sanjan.billingSoftware.io.ItemRequest;
import com.Sanjan.billingSoftware.io.ItemResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface ItemService {

    ItemResponse add(ItemRequest request, MultipartFile file);
    List<ItemResponse> fetchItems();
    void deleteItem(String itemId);
}
