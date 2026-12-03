#!/usr/bin/env python3
"""Provide deletion-resilient hypermedia pagination."""

import csv
from typing import Dict, List, Optional, Union


class Server:
    """Paginate a database of popular baby names by stable row indexes."""

    DATA_FILE = "Popular_Baby_Names.csv"

    def __init__(self) -> None:
        """Initialize empty caches for the dataset and its indexed rows."""
        self.__dataset: Optional[List[List[str]]] = None
        self.__indexed_dataset: Optional[Dict[int, List[str]]] = None

    def dataset(self) -> List[List[str]]:
        """Load and cache the baby names dataset, excluding its header."""
        if self.__dataset is None:
            with open(self.DATA_FILE, encoding="utf-8") as file:
                reader = csv.reader(file)
                dataset = [row for row in reader]
            self.__dataset = dataset[1:]

        return self.__dataset

    def indexed_dataset(self) -> Dict[int, List[str]]:
        """Return the dataset mapped to its original zero-based indexes."""
        if self.__indexed_dataset is None:
            dataset = self.dataset()
            truncated_dataset = dataset[:1000]
            self.__indexed_dataset = {
                index: dataset[index] for index in range(len(dataset))
            }

        return self.__indexed_dataset

    def get_hyper_index(
        self, index: Optional[int] = None, page_size: int = 10
    ) -> Dict[str, Union[int, List[List[str]]]]:
        """Return an indexed page with a cursor resilient to deleted rows."""
        if index is None:
            index = 0

        dataset_size = len(self.dataset())
        assert isinstance(index, int) and 0 <= index < dataset_size
        assert isinstance(page_size, int) and page_size > 0

        indexed_dataset = self.indexed_dataset()
        data: List[List[str]] = []
        next_index = index

        while next_index < dataset_size and len(data) < page_size:
            if next_index in indexed_dataset:
                data.append(indexed_dataset[next_index])
            next_index += 1

        return {
            "index": index,
            "next_index": next_index,
            "page_size": len(data),
            "data": data,
        }
