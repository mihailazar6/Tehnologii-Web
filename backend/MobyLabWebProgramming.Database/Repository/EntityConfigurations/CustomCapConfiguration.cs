using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using MobyLabWebProgramming.Database.Repository.Entities;

namespace MobyLabWebProgramming.Database.Repository.EntityConfigurations;

public class CustomCapConfiguration : IEntityTypeConfiguration<CustomCap>
{
    public void Configure(EntityTypeBuilder<CustomCap> builder)
    {
        builder.Property(e => e.Id)
            .IsRequired();
        builder.HasKey(x => x.Id);
        builder.Property(e => e.Name)
            .HasMaxLength(255)
            .IsRequired();
        builder.Property(e => e.UploadedImagePath)
            .HasMaxLength(255)
            .IsRequired();
        builder.Property(e => e.Notes)
            .HasMaxLength(4095)
            .IsRequired(false);
        builder.Property(e => e.CreatedAt)
            .IsRequired();
        builder.Property(e => e.UpdatedAt)
            .IsRequired();

        builder.HasOne(e => e.Owner)
            .WithMany(e => e.CustomCaps)
            .HasForeignKey(e => e.OwnerId)
            .HasPrincipalKey(e => e.Id)
            .IsRequired()
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne(e => e.CapTemplate)
            .WithMany(e => e.CustomCaps)
            .HasForeignKey(e => e.CapTemplateId)
            .HasPrincipalKey(e => e.Id)
            .IsRequired()
            .OnDelete(DeleteBehavior.Restrict);
    }
}
