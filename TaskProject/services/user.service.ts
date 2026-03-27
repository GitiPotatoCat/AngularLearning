import { inject, Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable, catchError, map, throwError } from "rxjs";
import { User, UserApiResponse } from '../models/user.model'; 


// Query params shape for server-side operations 

export interface UserQueryParams {
    page?: number; 
    pageSize?: number; 
    sortKey?: keyof User; 
    sortDir?: 'asc' | 'desc'; 
    filter?: string; 
} 


// Service: thin HTTP adapter; no UI state 

@Injectable({ providedIn: 'root' }) 
export class UserService {
    
    // Angular 20: inject() replaces constructor injection 
    private readonly http = inject(HttpClient); 
    private readonly baseUrl = '/api/users'; 

    getUsers(query: UserQueryParams = {}) : Observable<UserApiResponse> {
        const params = this.buildParams(query); 

        return this.http 
            .get<UserApiResponse>(this.baseUrl, { params }) 
            .pipe(
                map(res => ({
                    ...res, 
                    // Normalise: guarantee arrays are never null/undefined 
                    data: res.data ?? [], 
                })), 
                catchError(err => throwError(() => 
                    new Error(`UserService.getUsers failed: ${err.message}`)
                ))
            );
    } 


    getUserById(id: number): Observable<User> {
        return this.http 
            .get<User>(`${this.baseUrl}/${id}`) 
            .pipe(
                catchError(err => throwError(() => 
                    new Error(`UserService.getUserById(${id}) failed: ${err.message}`)
                ))
            );
    }




    // -----Private Helpers ------------------ 
    private buildParams(query: UserQueryParams): HttpParams { 
        let params = new HttpParams(); 

        if (query.page != null) params = params.set('page', query.page); 
        if (query.pageSize != null) params = params.set('pageSize', query.pageSize); 
        if (query.sortKey) params = params.set('sortKey', query.sortKey as string); 
        if (query.sortDir) params = params.set('sortDir', query.sortDir); 
        if (query.filter) params = params.set('filter', query.filter); 

        return params;
    }
} 