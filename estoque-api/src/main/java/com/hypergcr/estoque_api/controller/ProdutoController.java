package com.hypergcr.estoque_api.controller;


import com.hypergcr.estoque_api.model.Produto;
import com.hypergcr.estoque_api.repository.ProdutoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;


import java.util.List;

@RestController 
@CrossOrigin("*")
@RequestMapping("/api/produtos") 
public class ProdutoController {

    @Autowired 
    private ProdutoRepository repository;

    @GetMapping 
    public List<Produto> listarTodos() {
        
        return repository.findAll();
    }
    @PostMapping 
    public Produto adicionarProduto(@RequestBody Produto novoProduto) {
        
        return repository.save(novoProduto);
    }
    @DeleteMapping("/{id}") 
    public void deletarProduto(@PathVariable Long id) {
        
        repository.deleteById(id);
    }
    @PutMapping("/{id}") 
    public Produto atualizarProduto(@PathVariable Long id, @RequestBody Produto produtoAtualizado) {
        
        
        produtoAtualizado.setId(id); 
        
        
        return repository.save(produtoAtualizado);
    }
}
