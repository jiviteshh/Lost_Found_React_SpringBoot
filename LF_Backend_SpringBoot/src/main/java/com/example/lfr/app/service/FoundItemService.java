package com.example.lfr.app.service;

import com.example.lfr.app.dto.FoundItemRequest;
import com.example.lfr.app.dto.ItemResponse;
import java.util.List;

public interface FoundItemService {
    ItemResponse createFoundItem(FoundItemRequest request);
    List<ItemResponse> getAllFoundItems();
    ItemResponse getFoundItemById(Long id);
    void deleteFoundItem(Long id);
    void markAsReturned(Long id);
}
