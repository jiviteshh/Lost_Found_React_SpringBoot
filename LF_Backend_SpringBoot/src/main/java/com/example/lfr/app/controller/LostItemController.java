package com.example.lfr.app.controller;

import com.example.lfr.app.dto.ApiResponse;
import com.example.lfr.app.dto.ItemResponse;
import com.example.lfr.app.dto.LostItemRequest;
import com.example.lfr.app.service.LostItemService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lost-items")
@RequiredArgsConstructor
public class LostItemController {

    private final LostItemService lostItemService;

    @PostMapping
    public ResponseEntity<ApiResponse<ItemResponse>> createLostItem(@Valid @RequestBody LostItemRequest request) {
        ItemResponse createdItem = lostItemService.createLostItem(request);
        return new ResponseEntity<>(ApiResponse.success(createdItem, "Lost item reported successfully"), HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<ItemResponse>>> getAllLostItems() {
        List<ItemResponse> items = lostItemService.getAllLostItems();
        return ResponseEntity.ok(ApiResponse.success(items, "Lost items fetched successfully"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ItemResponse>> getLostItemById(@PathVariable Long id) {
        ItemResponse item = lostItemService.getLostItemById(id);
        return ResponseEntity.ok(ApiResponse.success(item, "Lost item details fetched successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteLostItem(@PathVariable Long id) {
        lostItemService.deleteLostItem(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Lost item deleted successfully"));
    }
}
