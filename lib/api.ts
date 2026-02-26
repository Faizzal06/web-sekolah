import { NextResponse } from 'next/server';

export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
    pagination?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

// Success response helper
export function successResponse<T>(
    data: T,
    message?: string,
    status: number = 200
): NextResponse<ApiResponse<T>> {
    return NextResponse.json(
        {
            success: true,
            data,
            message,
        },
        { status }
    );
}

// Error response helper
export function errorResponse(
    error: string,
    status: number = 400
): NextResponse<ApiResponse> {
    return NextResponse.json(
        {
            success: false,
            error,
        },
        { status }
    );
}

// Paginated response helper
export function paginatedResponse<T>(
    data: T[],
    pagination: {
        page: number;
        limit: number;
        total: number;
    }
): NextResponse<ApiResponse<T[]>> {
    return NextResponse.json({
        success: true,
        data,
        pagination: {
            ...pagination,
            totalPages: Math.ceil(pagination.total / pagination.limit),
        },
    });
}

// Parse pagination params from URL
export function getPaginationParams(searchParams: URLSearchParams): {
    page: number;
    limit: number;
    skip: number;
} {
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '10')));
    const skip = (page - 1) * limit;

    return { page, limit, skip };
}

// Handle async API errors
export async function handleApiError(
    handler: () => Promise<NextResponse>
): Promise<NextResponse> {
    try {
        return await handler();
    } catch (error) {
        console.error('API Error:', error);

        if (error instanceof Error) {
            if (error.message === 'Unauthorized') {
                return errorResponse('Unauthorized', 401);
            }
            return errorResponse(error.message, 500);
        }

        return errorResponse('Internal server error', 500);
    }
}
