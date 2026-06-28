"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { EstimateResponse } from "@/lib/api/estimator";

const STORAGE_KEY = "csiglobal.estimate-history.v1";

export type EstimateRecord = EstimateResponse & {
  id: string;
  createdAt: string;
};

function createRecord(result: EstimateResponse): EstimateRecord {
  return {
    ...result,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    createdAt: new Date().toISOString()
  };
}

function parseStoredRecords(value: string | null): EstimateRecord[] {
  if (!value) return [];

  try {
    const parsed = JSON.parse(value) as EstimateRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getInitialRecords() {
  if (typeof window === "undefined") return [];
  return parseStoredRecords(window.localStorage.getItem(STORAGE_KEY));
}

export function useEstimateHistory() {
  const [records, setRecords] = useState<EstimateRecord[]>(getInitialRecords);
  const [selectedIds, setSelectedIds] = useState<string[]>(() => getInitialRecords().slice(0, 2).map((record) => record.id));

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }, [records]);

  useEffect(() => {
    setSelectedIds((current) => current.filter((id) => records.some((record) => record.id === id)));
  }, [records]);

  const addEstimate = useCallback((result: EstimateResponse) => {
    const record = createRecord(result);
    setRecords((current) => [record, ...current].slice(0, 20));
    setSelectedIds((current) => [record.id, ...current].slice(0, 4));
    return record;
  }, []);

  const removeEstimate = useCallback((id: string) => {
    setRecords((current) => current.filter((record) => record.id !== id));
    setSelectedIds((current) => current.filter((selectedId) => selectedId !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setRecords([]);
    setSelectedIds([]);
  }, []);

  const toggleSelected = useCallback((id: string) => {
    setSelectedIds((current) => {
      if (current.includes(id)) {
        return current.filter((selectedId) => selectedId !== id);
      }

      return [id, ...current].slice(0, 4);
    });
  }, []);

  const selectedRecords = useMemo(
    () => selectedIds.map((id) => records.find((record) => record.id === id)).filter((record): record is EstimateRecord => Boolean(record)),
    [records, selectedIds]
  );

  return {
    records,
    selectedIds,
    selectedRecords,
    addEstimate,
    removeEstimate,
    clearHistory,
    toggleSelected
  };
}
