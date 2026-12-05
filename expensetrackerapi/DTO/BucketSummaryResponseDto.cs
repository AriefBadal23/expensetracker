using expensetrackerapi.Models;
using NodaTime;

namespace expensetrackerapi.DTO;

public record BucketSummaryResponseDto
{
    public int Month { get; set; }
    public int Year { get; set; }
    public List<BucketTransaction>? Buckets { get; set; }
    public decimal TotalIncome { get; set; }
    public decimal TotalExpenses { get; set; }
    public decimal? TargetAmount { get; set; }
    public LocalDate TargetDate { get; set; }
}