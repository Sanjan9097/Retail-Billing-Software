package com.Sanjan.billingSoftware.service.impl;

import com.Sanjan.billingSoftware.entity.CategoryEntity;
import com.Sanjan.billingSoftware.io.CategoryRequest;
import com.Sanjan.billingSoftware.io.CategoryResponse;
import com.Sanjan.billingSoftware.repository.CategoryRepository;
import com.Sanjan.billingSoftware.repository.ItemRepository;
import com.Sanjan.billingSoftware.service.CategoryService;
import com.Sanjan.billingSoftware.service.FileUploadService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;


@Service
@RequiredArgsConstructor

public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

     private final FileUploadService fileUploadService;

     private final ItemRepository itemRepository;

    @Override
    public CategoryResponse add(CategoryRequest request, MultipartFile file){
     String imgUrl= fileUploadService.uploadFile(file);
     CategoryEntity newCategory= convertToEntity(request);
     newCategory.setImgUrl(imgUrl);
     newCategory=categoryRepository.save(newCategory);
     return convertToResponse(newCategory);
    }

    @Override
    public List<CategoryResponse> read(){
        return categoryRepository.findAll().stream().map(this::convertToResponse).toList();
    }

    @Override
    public void delete(String categoryId){
        CategoryEntity existingCategory= categoryRepository.findByCategoryId(categoryId).orElseThrow(()->new RuntimeException("Category not found: "+categoryId));
       fileUploadService.deleteFile(existingCategory.getImgUrl());
        categoryRepository.delete(existingCategory);
    }

private CategoryResponse convertToResponse(CategoryEntity newCategory){

  Integer itemsCount= itemRepository.countByCategoryId(newCategory.getId());
        return CategoryResponse.builder()
                .categoryId(newCategory.getCategoryId())
                .name(newCategory.getName())
                .description(newCategory.getDescription())
                .bgColor(newCategory.getBgColor())
                .imgUrl(newCategory.getImgUrl())
                .createdAt(newCategory.getCreatedAt())
                .items(itemsCount)
                .updatedAt(newCategory.getUpdatedAt()).build();
}
private CategoryEntity convertToEntity(CategoryRequest request){
        return CategoryEntity.builder().categoryId(UUID.randomUUID().toString())
                .name(request.getName())
                .description(request.getDescription())
                .bgColor(request.getBgColor()).build();
}
}
