package com.Sanjan.billingSoftware.controller;

import com.Sanjan.billingSoftware.io.CategoryRequest;
import com.Sanjan.billingSoftware.io.CategoryResponse;
import com.Sanjan.billingSoftware.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.ObjectMapper;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService categoryService;

    // ==============================
    // CREATE CATEGORY
    // ==============================
    @PostMapping("/admin/categories")
    @ResponseStatus(HttpStatus.CREATED)
    public CategoryResponse addCategory(
            @RequestPart("category") String categoryString,
            @RequestPart("file") MultipartFile file) {

        ObjectMapper objectMapper = new ObjectMapper();

        try {
            CategoryRequest request =
                    objectMapper.readValue(
                            categoryString,
                            CategoryRequest.class
                    );

            return categoryService.add(request, file);

        } catch (JacksonException e) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Exception occurred while parsing JSON: "
                            + e.getMessage()
            );
        }
    }

    // ==============================
    // GET ALL CATEGORIES
    // ==============================
    @GetMapping("/categories")
    public List<CategoryResponse> fetchCategories() {

        return categoryService.read();
    }

    // ==============================
    // DELETE CATEGORY
    // ==============================
    @DeleteMapping("/admin/categories/{categoryId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void remove(@PathVariable String categoryId) {

        try {
            categoryService.delete(categoryId);

        } catch (Exception e) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Category not found with category id: "
                            + categoryId
            );
        }
    }

    // ==============================
    // TEST POST API
    // ==============================
    @PostMapping("/admin/categories/test")
    @ResponseStatus(HttpStatus.CREATED)
    public String testCategoryPost(
            @RequestBody CategoryRequest request) {

        return "Category POST is working: "
                + request.getName();
    }
}
