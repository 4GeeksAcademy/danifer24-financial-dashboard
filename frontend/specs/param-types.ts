import type { BusinessType, GroupBy, OperationType, ISODateString } from './api-types'

export type DateRangeFilter = {
	start_date?: ISODateString
	end_date?: ISODateString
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
