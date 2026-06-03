import type { BusinessType, GroupBy, OperationType } from './api-types'

export type DateRangeFilter = {
	/** yyyy-mm-dd */
	start_date?: string
	/** yyyy-mm-dd */
	end_date?: string
}

export type AlertParams = DateRangeFilter & {
	threshold?: number
	group_by?: GroupBy
	business_type?: BusinessType
}

export type TopCategoriesParams = DateRangeFilter & {
	operation_type?: OperationType
	limit?: number
	business_type?: BusinessType
}
