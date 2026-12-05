using expensetrackerapi.Models;
using NodaTime;

namespace expensetrackerapi.DTO;

public class BucketResponseDto
{
    public required int Id { get; set; }
    public required string Name { get; set; }
    public required string Icon { get; set; }
    public required BucketTypes Type { get; set; }
    public decimal TargetAmount { get; set; }
    public LocalDate TargetDate { get; set; }
}