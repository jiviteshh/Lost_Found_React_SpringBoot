package com.example.lfr.app.service;

import com.example.lfr.app.dto.LostItemRequest;
import com.example.lfr.app.dto.ItemResponse;
import java.util.List;

public interface LostItemService {
    ItemResponse createLostItem(LostItemRequest request);
    List<ItemResponse> getAllLostItems();
    ItemResponse getLostItemById(Long id);
    void deleteLostItem(Long id);
    void markAsReturned(Long id);
}
