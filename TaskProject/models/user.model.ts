export type UserRole = 'Admin' | 'Editor' | 'Viewer'; 
export type UserStatus = 'Active' | 'Inactive'; 

export interface User {
    id: number, 
    name: string, 
    email: string, 
    role: UserRole, 
    status: UserStatus; 
} 


// API contract - wraps paginated responses 
export interface PaginatedResponse<T> {
    data: T[]; 
    total: number;  // total records (for server-side paginations) 
    page: number; 
    pageSize: number; 
} 


export type UserApiResponse = PaginatedResponse<User>; 


// ----------------------------------------------------
//  Grid Config - passed from Page to Component 
//  Keeps the grid truly reusable (not User-specific) 
//----------------------------------------------------- 

export interface GridColumn<T> {
    key: keyof T;       // type-safe column key
    header: string;     // display label 
    sortable?: boolean; 
    width?: string;         // e.g.: '180px', 'auto' 
    cell?: (row: T) => string;  // optional custom cell render function
} 


export interface GridConfig<T> {
    columns: GridColumn<T>[]; 
    pageSize?: number;      // default 10 
    pageSizes?: number[];       // e.g. [10, 25, 50] 
    globalFilter?: boolean      // show/hide search box 
}