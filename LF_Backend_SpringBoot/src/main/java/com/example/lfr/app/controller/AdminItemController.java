package com.example.lfr.app.controller;

import com.example.lfr.app.dto.ApiResponse;
import com.example.lfr.app.dto.ItemResponse;
import com.example.lfr.app.service.FoundItemService;
import com.example.lfr.app.service.LostItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
public class AdminItemController {

    private final LostItemService lostItemService;
    private final FoundItemService foundItemService;

    // Lost Items
    @GetMapping("/lost-items")
    public ResponseEntity<ApiResponse<List<ItemResponse>>> getAllLostItems() {
        List<ItemResponse> items = lostItemService.getAllLostItems();
        return ResponseEntity.ok(ApiResponse.success(items, "Lost items fetched successfully"));
    }

    @PutMapping("/lost-items/{id}/returned")
    public ResponseEntity<ApiResponse<Void>> markLostItemAsReturned(@PathVariable Long id) {
        lostItemService.markAsReturned(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Lost item marked as returned"));
    }

    @DeleteMapping("/lost-items/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteLostItem(@PathVariable Long id) {
        lostItemService.deleteLostItem(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Lost item deleted successfully"));
    }

    // Found Items
    @GetMapping("/found-items")
    public ResponseEntity<ApiResponse<List<ItemResponse>>> getAllFoundItems() {
        List<ItemResponse> items = foundItemService.getAllFoundItems();
        return ResponseEntity.ok(ApiResponse.success(items, "Found items fetched successfully"));
    }

    @PutMapping("/found-items/{id}/returned")
    public ResponseEntity<ApiResponse<Void>> markFoundItemAsReturned(@PathVariable Long id) {
        foundItemService.markAsReturned(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Found item marked as returned"));
    }

    @DeleteMapping("/found-items/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteFoundItem(@PathVariable Long id) {
        foundItemService.deleteFoundItem(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Found item deleted successfully"));
    }
}
