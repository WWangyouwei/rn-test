package com.mynewproject

import android.content.Intent
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import android.widget.Button
import android.widget.TextView

class NativeMainActivity : AppCompatActivity() {
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_native_main)
        
        val titleText = findViewById<TextView>(R.id.title_text)
        val goToReactButton = findViewById<Button>(R.id.go_to_react_button)
        
        titleText.text = "原生Android主页面\n点击下方按钮查看TabBar页面"
        
        goToReactButton.setOnClickListener {
            val intent = Intent(this, MainActivity::class.java)
            startActivity(intent)
        }
    }
}
