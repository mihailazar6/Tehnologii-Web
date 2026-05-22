using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MobyLabWebProgramming.Database.Repository.Entities;

namespace MobyLabWebProgramming.Database.Repository.EntityConfigurations;

public class OrderItemConfiguration : IEntityTypeConfiguration<OrderItem>
{
    public void Configure(EntityTypeBuilder<OrderItem> builder)
    {
        builder.Property(e => e.Id)
            .IsRequired();
        builder.HasKey(x => x.Id);
        builder.Property(e => e.Quantity)
            .IsRequired();
        builder.Property(e => e.UnitPrice)
            .HasPrecision(18, 2)
            .IsRequired();
        builder.Property(e => e.CreatedAt)
            .IsRequired();
        builder.Property(e => e.UpdatedAt)
            .IsRequired();

        builder.HasOne(e => e.Order)
            .WithMany(e => e.Items)
            .HasForeignKey(e => e.OrderId)
            .HasPrincipalKey(e => e.Id)
            .IsRequired()
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne(e => e.PreDesignedCap)
            .WithMany(e => e.OrderItems)
            .HasForeignKey(e => e.PreDesignedCapId)
            .HasPrincipalKey(e => e.Id)
            .IsRequired(false)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(e => e.CustomCap)
            .WithMany(e => e.OrderItems)
            .HasForeignKey(e => e.CustomCapId)
            .HasPrincipalKey(e => e.Id)
            .IsRequired(false)
            .OnDelete(DeleteBehavior.Restrict);

        // fk constraint
        builder.ToTable(t => t.HasCheckConstraint(
            "CK_OrderItem_OneCap",
            "(\"PreDesignedCapId\" IS NULL) <> (\"CustomCapId\" IS NULL)"));
    }
}
