using expensetrackerapi.Models;
using NodaTime;

namespace expensetrackerapi.DTO;

public class UserBucketResponseDto
{
    public decimal BucketTotal { get; set; }
    public required BucketResponseDto Bucket { get; set; }
    public decimal TargetAmount { get; set; }
    public LocalDate TargetDate { get; set; }
}