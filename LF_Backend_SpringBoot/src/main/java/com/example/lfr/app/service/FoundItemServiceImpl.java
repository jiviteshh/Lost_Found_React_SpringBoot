package com.example.lfr.app.service;

import com.example.lfr.app.dto.ItemResponse;
import com.example.lfr.app.dto.FoundItemRequest;
import com.example.lfr.app.exception.ResourceNotFoundException;
import com.example.lfr.app.model.FoundItem;
import com.example.lfr.app.repository.FoundItemRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class FoundItemServiceImpl implements FoundItemService {

    private final FoundItemRepository foundItemRepository;

    @Override
    public ItemResponse createFoundItem(FoundItemRequest request) {
        log.info("Creating new found item: {}", request.getTitle());
        FoundItem foundItem = new FoundItem();
        BeanUtils.copyProperties(request, foundItem);

        FoundItem savedItem = foundItemRepository.save(foundItem);
        return mapToResponse(savedItem);
    }

    @Override
    public List<ItemResponse> getAllFoundItems() {
        log.info("Fetching all found items");
        return foundItemRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ItemResponse getFoundItemById(Long id) {
        log.info("Fetching found item with id: {}", id);
        FoundItem foundItem = foundItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Found item not found with id: " + id));
        return mapToResponse(foundItem);
    }

    @Override
    public void deleteFoundItem(Long id) {
        log.info("Deleting found item with id: {}", id);
        if (!foundItemRepository.existsById(id)) {
            throw new ResourceNotFoundException("Found item not found with id: " + id);
        }
        foundItemRepository.deleteById(id);
    }

    @Override
    public void markAsReturned(Long id) {
        log.info("Marking found item as returned with id: {}", id);
        FoundItem foundItem = foundItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Found item not found with id: " + id));
        foundItem.setStatus(com.example.lfr.app.model.ItemStatus.RETURNED);
        foundItemRepository.save(foundItem);
    }

    private ItemResponse mapToResponse(FoundItem item) {
        ItemResponse response = new ItemResponse();
        BeanUtils.copyProperties(item, response);
        return response;
    }
}
