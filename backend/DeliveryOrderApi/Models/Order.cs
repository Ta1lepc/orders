using System.ComponentModel.DataAnnotations;

namespace DeliveryOrderApi.Models
{
    public class Order
    {
        public int Id { get; set; }

        public string OrderNumber { get; set; } = string.Empty;

        [Required(ErrorMessage = "Город отправителя обязателен для заполнения")]
        [MaxLength(200)]
        public string SenderCity { get; set; } = string.Empty;

        [Required(ErrorMessage = "Адрес отправителя обязателен для заполнения")]
        [MaxLength(500)]
        public string SenderAddress { get; set; } = string.Empty;

        [Required(ErrorMessage = "Город получателя обязателен для заполнения")]
        [MaxLength(200)]
        public string ReceiverCity { get; set; } = string.Empty;

        [Required(ErrorMessage = "Адрес получателя обязателен для заполнения")]
        [MaxLength(500)]
        public string ReceiverAddress { get; set; } = string.Empty;

        [Required(ErrorMessage = "Вес груза обязателен для заполнения")]
        [Range(0.01, 100000, ErrorMessage = "Вес груза должен быть больше 0")]
        public decimal Weight { get; set; }

        [Required(ErrorMessage = "Дата забора груза обязательна для заполнения")]
        public DateTime PickupDate { get; set; }

        public DateTime CreatedAt { get; set; }
    }
}
