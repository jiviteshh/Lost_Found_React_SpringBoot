package com.example.lfr.app.controller;

import com.example.lfr.app.dto.ApiResponse;
import com.example.lfr.app.dto.ItemResponse;
import com.example.lfr.app.dto.FoundItemRequest;
import com.example.lfr.app.service.FoundItemService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/found-items")
@RequiredArgsConstructor
public class FoundItemController {

    private final FoundItemService foundItemService;

    @PostMapping
    public ResponseEntity<ApiResponse<ItemResponse>> createFoundItem(@Valid @RequestBody FoundItemRequest request) {
        ItemResponse createdItem = foundItemService.createFoundItem(request);
        return new ResponseEntity<>(ApiResponse.success(createdItem, "Found item reported successfully"), HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<ItemResponse>>> getAllFoundItems() {
        List<ItemResponse> items = foundItemService.getAllFoundItems();
        return ResponseEntity.ok(ApiResponse.success(items, "Found items fetched successfully"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ItemResponse>> getFoundItemById(@PathVariable Long id) {
        ItemResponse item = foundItemService.getFoundItemById(id);
        return ResponseEntity.ok(ApiResponse.success(item, "Found item details fetched successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteFoundItem(@PathVariable Long id) {
        foundItemService.deleteFoundItem(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Found item deleted successfully"));
    }
}
