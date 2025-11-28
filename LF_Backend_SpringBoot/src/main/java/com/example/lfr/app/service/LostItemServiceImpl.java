package com.example.lfr.app.service;

import com.example.lfr.app.dto.ItemResponse;
import com.example.lfr.app.dto.LostItemRequest;
import com.example.lfr.app.exception.ResourceNotFoundException;
import com.example.lfr.app.model.LostItem;
import com.example.lfr.app.repository.LostItemRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class LostItemServiceImpl implements LostItemService {

    private final LostItemRepository lostItemRepository;

    @Override
    public ItemResponse createLostItem(LostItemRequest request) {
        log.info("Creating new lost item: {}", request.getTitle());
        LostItem lostItem = new LostItem();
        BeanUtils.copyProperties(request, lostItem);
        
        LostItem savedItem = lostItemRepository.save(lostItem);
        return mapToResponse(savedItem);
    }

    @Override
    public List<ItemResponse> getAllLostItems() {
        log.info("Fetching all lost items");
        return lostItemRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ItemResponse getLostItemById(Long id) {
        log.info("Fetching lost item with id: {}", id);
        LostItem lostItem = lostItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lost item not found with id: " + id));
        return mapToResponse(lostItem);
    }

    @Override
    public void deleteLostItem(Long id) {
        log.info("Deleting lost item with id: {}", id);
        if (!lostItemRepository.existsById(id)) {
            throw new ResourceNotFoundException("Lost item not found with id: " + id);
        }
        lostItemRepository.deleteById(id);
    }

    @Override
    public void markAsReturned(Long id) {
        log.info("Marking lost item as returned with id: {}", id);
        LostItem lostItem = lostItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lost item not found with id: " + id));
        lostItem.setStatus(com.example.lfr.app.model.ItemStatus.RETURNED);
        lostItemRepository.save(lostItem);
    }

    private ItemResponse mapToResponse(LostItem item) {
        ItemResponse response = new ItemResponse();
        BeanUtils.copyProperties(item, response);
        return response;
    }
}
