package com.veloura.controller.admin;

import com.veloura.entity.Collection;
import com.veloura.repository.CollectionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/collections")
@PreAuthorize("hasRole('ADMIN')")
public class AdminCollectionController {

    @Autowired
    private CollectionRepository collectionRepository;

    @GetMapping
    public ResponseEntity<List<Collection>> getAllCollections() {
        return ResponseEntity.ok(collectionRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Collection> getCollection(@PathVariable Integer id) {
        return collectionRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Collection> createCollection(@RequestBody Collection collection) {
        if (collection.getSlug() == null || collection.getSlug().isEmpty()) {
            collection.setSlug(collection.getName().toLowerCase().replaceAll("[^a-z0-9]+", "-"));
        }
        return ResponseEntity.ok(collectionRepository.save(collection));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Collection> updateCollection(@PathVariable Integer id, @RequestBody Collection collectionDetails) {
        return collectionRepository.findById(id)
                .map(collection -> {
                    collection.setName(collectionDetails.getName());
                    collection.setSlug(collectionDetails.getSlug());
                    collection.setDescription(collectionDetails.getDescription());
                    collection.setImageUrl(collectionDetails.getImageUrl());
                    collection.setVisibility(collectionDetails.getVisibility());
                    collection.setDisplayOrder(collectionDetails.getDisplayOrder());
                    collection.setIsActive(collectionDetails.getIsActive());
                    return ResponseEntity.ok(collectionRepository.save(collection));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCollection(@PathVariable Integer id) {
        return collectionRepository.findById(id)
                .map(collection -> {
                    collectionRepository.delete(collection);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
