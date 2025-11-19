package school.sptech.fastfood.model;


public class Pedido {

    private String cliente;
    private String item;
    private int quantidade;

    public Pedido() {}

    public String getCliente() { return cliente; }
    public void setCliente(String cliente) { this.cliente = cliente; }

    public String getItem() { return item; }
    public void setItem(String item) { this.item = item; }

    public int getQuantidade() { return quantidade; }
    public void setQuantidade(int quantidade) { this.quantidade = quantidade; }

    @Override
    public String toString() {
        return "Pedido{cliente='" + cliente + "', item='" + item + "', quantidade=" + quantidade + "}";
    }
}
