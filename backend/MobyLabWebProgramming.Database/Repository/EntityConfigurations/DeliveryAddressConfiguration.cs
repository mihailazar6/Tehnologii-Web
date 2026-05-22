using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MobyLabWebProgramming.Database.Repository.Entities;

namespace MobyLabWebProgramming.Database.Repository.EntityConfigurations;

public class DeliveryAddressConfiguration : IEntityTypeConfiguration<DeliveryAddress>
{
    public void Configure(EntityTypeBuilder<DeliveryAddress> builder)
    {
        builder.Property(e => e.Id)
            .IsRequired();
        builder.HasKey(x => x.Id);
        builder.Property(e => e.FullName)
            .HasMaxLength(255)
            .IsRequired();
        builder.Property(e => e.Phone)
            .HasMaxLength(64)
            .IsRequired();
        builder.Property(e => e.Country)
            .HasMaxLength(128)
            .IsRequired();
        builder.Property(e => e.City)
            .HasMaxLength(128)
            .IsRequired();
        builder.Property(e => e.Street)
            .HasMaxLength(255)
            .IsRequired();
        builder.Property(e => e.ZipCode)
            .HasMaxLength(32)
            .IsRequired();
        builder.Property(e => e.CreatedAt)
            .IsRequired();
        builder.Property(e => e.UpdatedAt)
            .IsRequired();

        // one-to-one
        builder.HasOne(e => e.Order)
            .WithOne(e => e.DeliveryAddress)
            .HasForeignKey<DeliveryAddress>(e => e.OrderId)
            .HasPrincipalKey<Order>(e => e.Id)
            .IsRequired()
            .OnDelete(DeleteBehavior.Cascade);
        builder.HasIndex(e => e.OrderId).IsUnique();
    }
}
