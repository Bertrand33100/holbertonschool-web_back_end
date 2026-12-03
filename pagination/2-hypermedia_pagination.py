#!/usr/bin/env python3
"""Provide hypermedia pagination for the baby names dataset."""

import csv
import math
from typing import Dict, List, Optional, Tuple, Union


def index_range(page: int, page_size: int) -> Tuple[int, int]:
    """Return the start and end indexes for a page of results."""
    start = (page - 1) * page_size
    end = page * page_size
    return (start, end)


class Server:
    """Paginate a database of popular baby names."""

    DATA_FILE = "Popular_Baby_Names.csv"

    def __init__(self) -> None:
        """Initialize the server with an unloaded dataset cache."""
        self.__dataset: Optional[List[List[str]]] = None

    def dataset(self) -> List[List[str]]:
        """Load and cache the baby names dataset, excluding its header."""
        if self.__dataset is None:
            with open(self.DATA_FILE, encoding="utf-8") as file:
                reader = csv.reader(file)
                dataset = [row for row in reader]
            self.__dataset = dataset[1:]

        return self.__dataset

    def get_page(
        self, page: int = 1, page_size: int = 10
    ) -> List[List[str]]:
        """Return the rows belonging to the requested page."""
        assert isinstance(page, int) and page > 0
        assert isinstance(page_size, int) and page_size > 0

        start, end = index_range(page, page_size)
        dataset = self.dataset()
        if start >= len(dataset):
            return []

        return dataset[start:end]

    def get_hyper(
        self, page: int = 1, page_size: int = 10
    ) -> Dict[str, Union[int, None, List[List[str]]]]:
        """Return a page of results with hypermedia pagination metadata."""
        data = self.get_page(page, page_size)
        total_pages = math.ceil(len(self.dataset()) / page_size)
        next_page = page + 1 if page < total_pages else None
        prev_page = page - 1 if page > 1 else None

        return {
            "page_size": len(data),
            "page": page,
            "data": data,
            "next_page": next_page,
            "prev_page": prev_page,
            "total_pages": total_pages,
        }
