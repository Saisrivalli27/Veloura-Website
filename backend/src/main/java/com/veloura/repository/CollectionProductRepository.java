package com.veloura.repository;

import com.veloura.entity.CollectionProduct;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CollectionProductRepository extends JpaRepository<CollectionProduct, CollectionProduct.CollectionProductId> {
    List<CollectionProduct> findByCollectionIdOrderByDisplayOrderAsc(Long collectionId);
}
