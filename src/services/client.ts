import axios from "axios"
import { environment } from "@/configs/environment"

/**
 * A service that provides the axios instance for making HTTP requests.
 *
 * @module services/client
 */

export const api = axios.create({
  baseURL: environment.API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json",
  },
  timeout: 10_000,
})